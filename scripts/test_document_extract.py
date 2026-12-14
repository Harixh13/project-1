import unittest
from document_extract import extract_bytes
class Tests(unittest.TestCase):
    def test_html(self):
        raw=b'<p>Official examination notification with application instructions.</p><script>ignore me</script>'
        text,h=extract_bytes(raw,'text/html')
        self.assertNotIn('ignore me',text)
        self.assertNotEqual(h,extract_bytes(raw+b' ', 'text/html')[1])
    def test_invalid_pdf(self):
        with self.assertRaises(ValueError): extract_bytes(b'not pdf','application/pdf')
    def test_empty(self):
        with self.assertRaises(ValueError): extract_bytes(b'<p></p>','text/html')
