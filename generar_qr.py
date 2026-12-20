import sys
import qrcode

if len(sys.argv) != 2:
    raise SystemExit('Uso: python generar_qr.py "https://tu-url-publicada/"')

url = sys.argv[1].strip()
qr = qrcode.QRCode(
    version=None,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=12,
    border=4,
)
qr.add_data(url)
qr.make(fit=True)
img = qr.make_image(fill_color="black", back_color="white")
img.save("QR.png")
print("QR.png creado para:", url)
