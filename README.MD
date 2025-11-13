Pasos para utilizar el repositorio:

1 - Primero clone el repositorio en su equipo

2 - Navegue hasta el repositorio

```
cd login-vue-express
```

3 - Cree otra consola con la misma ubicación

4 - Escriba en la primera consola. Esto corresponde al backend del proyecto (APIs en Express.js), tenga en cuenta que el puerto por defecto será el puerto 3000, podrá cambiarlo luego en el .env del directorio Backend
```
cd backend
echo PORT=3000 > .env
npm install
npm run dev
```

5 - Escriba en la segunda consola. Esto corresponde al frontend del proyecto (Elaborado en Vue.js)
```
cd frontend
npm install
npm run dev
```
6 - Por último, ingrese a localhost con el puerto 5173 o presione <a href="http://localhost:5173">aquí</a>

> [!NOTE]
> Elaborado por: Nelson Guerrero
