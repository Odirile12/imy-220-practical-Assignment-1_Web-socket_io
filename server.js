const {socket}=requier("socket.io");
const express= requier('express');

const app=express();
const PORT = 3000 || process.env.PORT;

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})