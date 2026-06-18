06.05.2026

props:
        props stands for properties in reactjs
        props are use to pass the information from parent component to child component but viceversa is not possible
        props are passed as the attribute to the child component 

why do we need props?
        to pass the dynamic data from parent component to child component
        to share the data from one component to multiple component

key features of props:
        props are read only in nature(props cannot be modify by the receiving component)
        uni-directional data flow(data flows from parent to child(top to bottom))
        reusable(with the help of props we can share the common data and make component customizable and reusable)
        support various datatype(null,boolean,array,number,string,undefined,etc...)

***note***
we cannot display boolean (true or false), null, undefined values on the browser because this values are used to perform condition checking.

how to pass props one component to another component:
***example***
        let parent=()=>{
            return(
                <child username={"john"} age={20}/>
            )             |         |
                         key       value      key+value=property
        }
        expert default parent;

***example***
        let child=(props)=>{
                     |
                    object=>props parameter
            return(
                <div>
                <h1>{props.username}</h1>
                <h1>{props.age}</h1>
                </div>
            )             
        }
        expert default parent;

07.05.2026


        2. the datatype of props is object that means the data which is send from the parent component is stored in the form of object inside the props parameter.
                                        <child username={'john'} age={20}>
                                                   |
                                        {
                                                username:"john"
                                                age:20
                                        }

props destructuring :
        we can destructure the props in two ways
                1. props.property/keyname
                        example:
                           const child =(props)=>{
                                let {p1,p2,p3...}=props;
                                return jsx;
                           }
                2. inside props parameter place =({})
                        example:
                           const child =({p1,p2,p3,...})=>{
                                                |
                                        in this place of props parameter(directlr destructuring)
                                return jsx;
                           }

props.children:
        * by default inside the reactjs we will folloe selfclosing component syntax
        * but whenever we are using opening and closing component syntax as well as inf we are passing content as the html tags,components are considered aschildren for the props
        * if we want to access the children(html,)we have to use one predefined keyword that is props.children
                        <child component>
                children ------ <h1> heading </h1> -----html tag
                children ------ <p> paragraph </p> -----html tag
                children ------ <user profile/> --------react component
                        </child component>