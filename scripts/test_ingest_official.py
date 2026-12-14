import unittest
from ingest_official import extract,digest
class Tests(unittest.TestCase):
    def test_links(self):
        html='<a href="/notice">Exam notification</a><a href="https://evil.example/x">Exam notification</a><a href="/notice#x">Exam notification</a>'
        self.assertEqual(extract(html,"https://mcc.nic.in/"),[("https://mcc.nic.in/notice","Exam notification")])
    def test_hash(self):
        self.assertEqual(digest("Exam"),digest("Exam"))
        self.assertNotEqual(digest("Exam"),digest("Exam revised"))
    def test_empty(self):
        self.assertEqual(extract("<p>nothing</p>","https://mcc.nic.in/"),[])
if __name__=="__main__": unittest.main()
