import React from 'react';
function Awards() {
    return ( 
      <div className='container p-5 mt-5 mb-3'>
        <div className='row p-2'>
            <div className='col-6 p-5'> 
              <div>
                <h1 className='mb-5'>Trust with confidence</h1>
              </div>
              <h3 className='mt-5 mb-3'> Customer-first always</h3>
              <p className='text-muted'>
That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
<h3 className='mt-5 mb-3'>No spam or gimmicks</h3>
<p  className='text-muted'> No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.

</p>
<h3 className='mt-5 mb-3'>The Zerodha universe</h3>
<p  className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.

</p>
<h3 className='mt-5 mb-3'>Do better with money</h3>
<p  className='text-muted'>Do better with money
With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money</p>
            </div>
            <div className='col-6'>
  <img style={{width:"90%" , height:"80%"}} src='media/images/ecosystem.png'></img>

            <div className='container text-center mt-4 mx-4 p-4'>
              <div className='row '> 
              <a className='col-5 '   href=''>Explore Our Products <i class="fa-regular fa-arrow-right"></i></a>
               <a  className='col-5' href=''>Try Kito Demo <i class="fa-regular fa-arrow-right"></i></a>

               </div>
            </div>
            </div>
        </div>
        <div>
          <img className='mt-5  d-block mx-auto' src='media/images/pressLogos.png'></img>
        </div>
      </div>
     );
}

export default Awards;