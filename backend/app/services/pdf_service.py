from langchain_community.document_loaders import PyPDFLoader

def extract_pdf(file_path):

    loader = PyPDFLoader(str(file_path))

    documents = loader.load()

    return documents