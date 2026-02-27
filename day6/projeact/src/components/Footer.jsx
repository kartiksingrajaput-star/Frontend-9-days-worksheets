import React from 'react'

const Footer = () => {
  return (
    <div>
      <div style={{backgroundColor:"black",color:"#fff",padding:"20px",display:"flex",flexDirection:"row",justifyContent:"center",gap:"70px",marginTop:"20px"}}>

       <div>
        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/57/KFC_logo-image.svg/250px-KFC_logo-image.svg.png" alt="logo img" style={{height:"100px",marginTop:"20px"}}/>

       </div>

      {/*first information*/}
<div>     
<h1>legal</h1>
<p> Terms and conditions <br/>
privasy center<br/>
Disclaimer<br/>
caution Notice</p>
</div>

{/*third information*/}
<div>
<h1>KFC Food</h1>
<p>
Menu<br/>
order card lookup <br/>
gift card <br/>
nutration & allergen
</p>
</div>

{/*third information*/}
<div>
<h1>support</h1>
<p>
    get help <br/>
    contact Us<br/>
KFC Feedback <br/>
privasy center
</p>
</div>





        {/*second informstion*/} 

       <div>
        <h1>KFC India</h1>
         <p>About KFC <br/>
         KFC Care<br/>
         Careers <br />our golden past <br />
        Responsible Discosure</p>
       </div>


        
      </div>

    </div>
  )
}

export default Footer
