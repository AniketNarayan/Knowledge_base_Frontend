import React from "react";

 const FileUpload: React.FC = () => {
return(
    <>
    <div className="card">
        <h2>Upload Document</h2>
        <input type="file" />
        <p className="hint">PDF, DOCX or TXT supported</p>
    </div>
    {/* <div className="my-card">
    <h2>My Card</h2>
    </div> */}
    </>
)
}

export default FileUpload;