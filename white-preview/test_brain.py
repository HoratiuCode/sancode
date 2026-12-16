import json,tempfile,threading,unittest,urllib.request,urllib.error
from pathlib import Path
from brain_server import make_server,Memory
class Integration(unittest.TestCase):
    def test_isolation_review_and_move(self):
        with tempfile.TemporaryDirectory() as d:
            db=Path(d)/'data.sqlite3'; got=[]
            def fake(task,notes):got.append((task,notes));return "Reuse the parser. Test one path."
            with make_server(0,db,fake) as s:
                t=threading.Thread(target=s.serve_forever,daemon=True);t.start()
                base='http://127.0.0.1:'+str(s.server_port)
                def call(path,payload=None):
                    r=urllib.request.Request(base+path,None if payload is None else json.dumps(payload).encode(),{'Content-Type':'application/json'})
                    with urllib.request.urlopen(r,timeout=3) as rr:return rr.read()
                try:
                    self.assertIn(b'Brain workspace',call('/brain/'))
                    call('/api/memory',{'project':'first','notes':['Keep SQLite']})
                    self.assertEqual(Memory(db).read('first'),['Keep SQLite'])
                    self.assertEqual(json.loads(call('/api/memory?project=second'))['notes'],[])
                    with self.assertRaises(urllib.error.HTTPError) as error:call('/api/review',{'project':'second','task':'Add a parser'})
                    self.assertEqual(error.exception.code,403);self.assertEqual(got,[])
                    x=json.loads(call('/api/memory?project=first'))
                    call('/api/memory',{'project':'second','notes':x['notes']})
                    call('/api/review',{'project':'second','task':'Add a parser','consent':True})
                    self.assertEqual(got,[('Add a parser',['Keep SQLite'])])
                    self.assertEqual(Memory(db).read('second'),['Keep SQLite'])
                    with self.assertRaises(urllib.error.HTTPError):call('/brain_server.py')
                finally:s.shutdown();t.join(timeout=3)
if __name__=='__main__':unittest.main()
