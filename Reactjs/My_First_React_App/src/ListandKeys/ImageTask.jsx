import React from 'react'

const ImageTask = () => {
    let pathStore = ["../../public/berry.png","../../public/camera.png"]
    
  return (
    <div>
      {
          pathStore.map((path,index)=>{
              return <img key={index} src={path} alt="" width={100} height={100} />
          })
      }
    </div>
  )
}

export default ImageTask