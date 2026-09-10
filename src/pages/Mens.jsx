import React from 'react'
import '../styles/mens.css'
import axios from 'axios';
const Mens = () => {
  let url="http://localhost:5000/products";
    let [mensdata, setmensdata]=useState([]);
    const getmensdata=()=>{
      axios.get(url)
      .then(res => setmensdata(res.data))
      .catch(err=>console.log(err))
    }
    useEffect(()=>{
      getmensdata();
    },[]);
    return (
      <div className="mens-container">
        {mensdata.map((x)=>{
          return (
            <div className="mens-card" key={x.id}>
              <img src={x.img_url} alt="" height={"100%"} width={"100%"} />
            </div>
          );
        })}
      </div>
    );
}

export default Mens
