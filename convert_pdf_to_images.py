import fitz
import os

pdf_path = 'Online_Book_Management_System_Synopsis.pdf'
if os.path.exists(pdf_path):
    doc = fitz.open(pdf_path)
    print(f'Total pages in PDF: {len(doc)}')
    for i, page in enumerate(doc):
        pix = page.get_pixmap(dpi=150)
        out_name = f'pdf_page_{i+1}.png'
        pix.save(out_name)
        print(f'Saved {out_name}')
    print('Done rendering all pages!')
else:
    print('PDF file not found!')
