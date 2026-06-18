import React from "react";
import ReactDOM from "react-dom/client"

ReactDOM.createRoot(document.querySelector("#root")).render(<>
    <h1>iam header</h1>
    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
        Consequatur fugit veniam nesciunt aspernatur sit pariatur, <br />
        autem possimus. 
        Eaque rem architecto, sit exercitationem et asperiores optio nemo quia corporis 
        repellendus. Dolorum.</p>
</>)

//&&&&&&&& 13.06 
// div is used to hold the multi tag but it cover extra space in actual document.
// avoid extra space in actual doc to create fragment replace div into (**react.fragment**)
// how to see extra space means type decument.all in console
// one more way is (**<> empty tag**), empty tag also called as fragment tag.