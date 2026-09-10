import React from 'react'
import '../styles/kids.css'
import axios from 'axios';

const Kids = () => {
  let url="http://localhost:5000/products";
  let [kidsdata, setkidsdata]=useState([]);
  const getkidsdata=()=>{
    axios.get(url)
    .then(res => setkidsdata(res.data))
    .catch(err=>console.log(err))
  }
  useEffect(()=>{
    getkidsdata();
  },[]);
  return (
    <div className="kids-container">
      {kidsdata.map((x)=>{
        return (
          <div className="kids-card" key={x.id}>
            <img src={x.img_url} alt="" height={"100%"} width={"100%"} />
          </div>
        );
      })}
    </div>
  );
}

export default Kids
