"""
Detección de movimiento con OpenCV.

Controles:
  - q o Q en la ventana de cámara para salir.
  - Esc en la ventana de cámara para salir.
  - q en la consola para salir en Windows.

Requisito: pip install opencv-python
"""

import sys

import cv2


CAMARA_ID = 0
AREA_MINIMA = 800


def tecla_q_en_consola():
    """Detecta q sin bloquear el bucle cuando se ejecuta en una consola Windows."""
    if sys.platform != "win32" or not sys.stdin.isatty():
        return False

    import msvcrt

    if msvcrt.kbhit():
        return msvcrt.getwch().lower() == "q"
    return False


def main():
    cap = cv2.VideoCapture(CAMARA_ID)

    try:
        if not cap.isOpened():
            print("No se pudo abrir la cámara. Prueba cambiar CAMARA_ID a 1.")
            return

        fondo = cv2.createBackgroundSubtractorMOG2(
            history=500,
            varThreshold=40,
            detectShadows=True,
        )

        print("Cámara iniciada. Pulsa q en la ventana o consola, o Esc en la ventana.")

        while True:
            ret, frame = cap.read()
            if not ret:
                print("No se pudo leer el frame de la cámara.")
                break

            mascara = fondo.apply(frame)
            _, mascara = cv2.threshold(mascara, 244, 255, cv2.THRESH_BINARY)
            mascara = cv2.erode(mascara, None, iterations=2)
            mascara = cv2.dilate(mascara, None, iterations=2)

            contornos, _ = cv2.findContours(
                mascara, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE
            )

            movimiento_detectado = False
            for contorno in contornos:
                if cv2.contourArea(contorno) < AREA_MINIMA:
                    continue

                movimiento_detectado = True
                x, y, w, h = cv2.boundingRect(contorno)
                cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)

            texto = "Movimiento detectado" if movimiento_detectado else "Sin movimiento"
            color = (0, 0, 255) if movimiento_detectado else (200, 200, 200)
            cv2.putText(
                frame,
                texto,
                (10, 30),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.8,
                color,
                2,
            )

            cv2.imshow("Camara", frame)
            cv2.imshow("Mascara de movimiento", mascara)

            tecla = cv2.waitKey(1) & 0xFF
            if tecla in (ord("q"), ord("Q"), 27) or tecla_q_en_consola():
                break
    finally:
        cap.release()
        cv2.destroyAllWindows()


if __name__ == "__main__":
    main()
