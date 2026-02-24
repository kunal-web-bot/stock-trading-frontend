import React from 'react';
function Universe() {
    return (  
        <div className='container mt-5'>
            <div className='row    p-5 text-center'>
<h1 >The Zerodha Universe</h1>
<p className='mt-4 text-muted'>Extend your trading and investment experience even further with our partner platforms</p>
<div className='col-4 mt-4 p-3'>
 <img src="media/images/smallcaseLogo.png" />
          <p className="text-small text-muted mb-5">Thematic investment platform</p>
           <img src="media/images/dittoLogo.png" className='mt-3' style={{width:"40%"}}/>
          <p className=" mt-2 text-small text-muted">Thematic investment platform</p>
</div>
<div className='col-4 mt-4 p-3'>
    
 <img src="media/images/streakLogo.png"  style={{width:"40%"}}/>
          <p className="text-small text-muted mb-5">Thematic investment platform</p>
           <img src="media/images/goldenpiLogo.png" style={{width:"40%"}} className='mt-3'/>
          <p className=" mt-3 text-small text-muted">Thematic investment platform</p>
</div>
<div className='col-4 mt-4 p-3'>
    
 <img src="media/images/sensibullLogo.svg" style={{width:"40%"}}/>
          <p className=" mt-3 text-small text-muted mb-5">Thematic investment platform</p>
           <img src="media/images/zerodhaFundhouse.png" className='mt-4' style={{width:"40%"}}/>
          <p className=" mt-3 text-small text-muted">Thematic investment platform</p>
</div>
   <button
          className="p-2 btn btn-primary  mt-3 fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
            </div>
        </div>
    );
}

export default Universe;