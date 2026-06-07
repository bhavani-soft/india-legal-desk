import zipfile
import xml.etree.ElementTree as ET
import sys

def read_docx(file_path):
    try:
        doc = zipfile.ZipFile(file_path)
        xml_content = doc.read('word/document.xml')
        doc.close()
        tree = ET.XML(xml_content)
        
        # Word XML namespaces
        WORD_NAMESPACE = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
        PARA = WORD_NAMESPACE + 'p'
        TEXT = WORD_NAMESPACE + 't'
        
        paragraphs = []
        for paragraph in tree.iter(PARA):
            texts = [node.text
                     for node in paragraph.iter(TEXT)
                     if node.text]
            if texts:
                paragraphs.append(''.join(texts))
        
        with open('schema.txt', 'w', encoding='utf-8') as f:
            f.write('\n'.join(paragraphs))
        print("Successfully extracted to schema.txt")
    except Exception as e:
        print(f"Error reading {file_path}: {e}")

if __name__ == '__main__':
    if len(sys.argv) > 1:
        read_docx(sys.argv[1])
    else:
        print("Provide a path to a docx file.")
