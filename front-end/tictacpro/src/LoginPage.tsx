
import './App.css'


function LoginPage() {


  return (
    <>
{/*  I put a body witha background color of  #1E1E1E */}
            <body className="bg-[#1E1E1E]">

{/*  I added self center to center items within the body */} 
              <div className='self-center' >
{/*  I made font Roboto bold with 60px size */}
                < p className=" font-bold -font-roboto: Roboto text-[60px] py-10">
                    LOGIN
                  </p>

                  <div >
      {/*  I made font Roboto bold with 60px size */}
                    <p className=" font-bold --font-roboto: Roboto text-[60px] py-10 ">
                      USERNAME
                    </p>
      {/*  I  added  created a textbox with a div */}
                    <div className= "h-[120px] w-[504px] rounded-full bg-[#D9D9D9]">

                   </div>
{/*  I made font Roboto bold with 60px size */}
                    <p className=" font-bold --font-roboto: Roboto text-[60px] py-10">
                       PASSWORD
                      </p>

                     
      {/*  I  added  created a textbox with a div */}
                    <div className= "h-[120px] w-[504px] rounded-full bg-[#D9D9D9] py-10">

                    </div>
                  <div className='self-center'>
    {/*  This is where I am having trouble with  */}
                < button className= " h-[126px] w-[440px] rounded-full bg-[#5663C7] ">

                      <p className='font-bold --font-roboto: Roboto text-[60px]'>
                          LOGIN
                      </p>
                      <img src="../src/assets/TikTacProLoginIcon1.png" alt="login" className=" h-[116px] w-[116px]"/>
                      </button>
                        </div>

                        </div>
                        </div>

  {/* This is the footer */}
                        < div className='bg-[#030C31] object-center fixed inset-x-0 bottom-0'>
                        <p className="--font-roboto: Roboto font-size:40px"> POWERED BY CODYZA</p>
                        </div>
            </ body>
</>
)
}

export default LoginPage


