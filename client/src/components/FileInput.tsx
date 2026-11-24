
// import { HiUpload } from "react-icons/hi"

type props = {
  changeField:(file:File)=>void
}
export default function FileInput({ changeField }:props) {
 

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if(!file) return
    changeField(file);
  }

  return <div>
    <input type="file" onChange={handleChange}   name="image" id = 'image'/>;


  </div>



}
