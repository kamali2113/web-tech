
<!-- media queries -->
* it is used to create responsive layout for different devices.
    SYNTAX:
***basic syntax***     
 @media(max-width:50px){
    //css here
}
***full syntax***
 @media devicetype (screenwidth) and (orientation){
    //css here
 }
 EXAMPLE:
 @media all (min-width:501px) and (max-width:1000px) and (orientation:landscape){
    //css here
 }

 device type-----------screen, print, all
 orientation: landscape and portrait

absolute units: px,cm,mm,pt
relative units: rem,em,%,vh,vw,vmin,vmax

 rem,em------16px
 rem-----------------> depends on root element(html)
 em------------------> depends on parent element
 %----------------> depends on parent
 vh-------------> screen height(viewport height)
 vw---------------> screen width (viewport width)
 vmin------------> between screen width and height which is minimum it will take that value
 vmax--------------> between screen width and height which is maximum it will take that value.