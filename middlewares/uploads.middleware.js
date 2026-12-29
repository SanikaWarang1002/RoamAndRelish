import multer from "multer";
import fs from "fs";
import path from "path";

const storage = multer.diskStorage({
    destination:  (req, file, cb) =>{
        // Destination folder
        const uploadPath = "./uploads";
        if(!fs.existsSync(uploadPath)){
            fs.mkdirSync(uploadPath, {recursive: true});
        }
        cb(null, uploadPath);
    },
    filename: (req,file, cb) =>{
        const ogName = file.originalname;
        const name = path.parse(ogName).name;
        const ext = path.parse(ogName).ext;
        const unique = Date.now();
        cb(null, name+ "-" +unique+ext);
    }
})

const upload = multer({storage: storage});
export default upload;