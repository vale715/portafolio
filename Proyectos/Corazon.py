from turtle import *

color('red', 'red')  # Color del borde y relleno
begin_fill()

# Dibujar el corazón
left(140)
forward(180)
circle(-90, 200)
left(120)
circle(-90, 200)
forward(180)

end_fill()
done()
