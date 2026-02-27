import React from 'react'

const Footer = () => {
  return (
    
      <div>
        
    
    <div>

      <div style={{backgroundColor:"black" ,color:"#fff",padding:"20px",  display:"flex", flexDirection:"row" ,justifyContent:"center", gap:"70px",marginTop:"20px"}}>

        <div>
          <img src="data:image/png;base64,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" alt="logo img" style={{height:"100px",marginTop:"20px"}} />
        </div>
      

        <div>
          <h1>Legal</h1>
          <p>Terms and Conditions <br />
          Privacy Center <br />
          Disclaimer <br />
          Caution Notice</p>
        </div>

        <div>
          <h1>Amazon India</h1>
          <p>About Amazon <br />
        Amazon Care <br />
          Careers <br />
          Our Golden Past <br />
        Responsible Disclosure</p>
        </div>

        <div>

          <h1> Amazon Food</h1>
          <p>
          Menu <br />
        Order Lookup  <br />
         Gift Card  <br />
        Nutrition & Allergen
          </p>
        </div>


        <div>
          <h1>support </h1>
          <p>
Get Help <br />
Contact Us <br />
Amazon Feedback <br />
Privacy Center
          </p>
        </div>


      </div>
    </div>
    
  



      </div>
  )
}


export default Footer