export let Sidebar = () => {
       const samecode = "code";
       const isloggedin =true;; 
       const greeting = isloggedin ? "welcome back" : " please login";

return(
   <div>
        <h2>Sidebar</h2>
        <p>{greeting}</p>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>    
        </ul>

        <p style={{fontSize: '50px'}} className={samecode}>20+30:{20+30}</p>
   </div>
)
}