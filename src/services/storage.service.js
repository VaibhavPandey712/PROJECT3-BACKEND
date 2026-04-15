import ImageKit from "imagekit";
import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

var imageKit=new ImageKit({
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT
})

async function uploadFile(file,filename){
    const response=await imageKit.upload({
        file:file,
        fileName:filename,
        folder:"project-3-folder"
    })
    return response;
}
export default uploadFile;