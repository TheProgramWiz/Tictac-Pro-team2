
import './App.css'


function LoginPage() {


  return (
    <>
    {/* I made a body element with the background the same as the figma design */}
    <body className="bg-[#1E1E1E]">
        {/* This div with className self center is to center the items within body */}
    <div className='self-center' >
    {/* This p  is suppose to output roboto with text Login at 60px bolded with 10 pixels of vertical padding */}
    < p className=" font-bold -font-roboto: Roboto text-[60px] py-10">
      LOGIN
    </p>
  
      {/* This p  is suppose to output roboto with text Login at 60px bolded with 20 pixels of vertical padding */}
          <p className=" font-bold --font-roboto: Roboto text-[60px] py-10 ">
            USERNAME
          </p>
            {/* This div  is supposed to be the textbox a height of 120p with 504 pixels width */}
<div className= "h-[120px] w-[504px] rounded-full bg-[#D9D9D9]">

</div>
   {/* This p  is suppose to output roboto with text Login at 60px bolded with 20 pixels of vertical padding */}
  <p className=" font-bold --font-roboto: Roboto text-[60px] py-10">
            PASSWORD
          </p>

         </div>
          {/* This div  is supposed to be the textbox a height of 120p with 504 pixels width */}
         <div className= "h-[120px] w-[504px] rounded-full bg-[#D9D9D9] py-10">

</div>


 {/* This is where I am having issue whenever  I put image on the button with the text one of the other gets push down and is not centered */}
<div className='self-center'>
  
< button className= " h-[126px] w-[440px] rounded-full bg-[#5663C7] ">
  <p className=" font-bold --font-roboto: Roboto text-[60px] py-10">
           LOGIN
          </p>

  <img src="../src/assets/TikTacProLoginIcon1.png" alt="login" className=" h-[116px] w-[116px]"/>
   
 



</button>
</div>



< div className='bg-[#030C31] object-center fixed
             inset-x-0
             bottom-0'>
  <p className="--font-roboto: Roboto font-size:40px"> POWERED BY CODYZA</p>
</div>
  </ body>
    </>
  )
}

export default LoginPage


