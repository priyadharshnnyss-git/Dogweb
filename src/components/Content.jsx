import React from 'react'
import img1 from "../assets/images/one.jpeg"
import img2 from "../assets/images/two.jpeg"
import img3 from "../assets/images/three.jpeg"
import img4 from "../assets/images/four.jpeg"
import img5 from "../assets/images/five.jpeg"
import img6 from "../assets/images/six.jpeg"
import img7 from "../assets/images/seven.jpeg"


var fig=[{
    image:img1,
    para:"Julie's Rabbit Ears"

},
{
    image:img2,
    para:"The Innocent Look"
},
{
   image:img3,
   para:"Big Eyed Buggy"
},
{
    image:img4,
    para:"The Saint Doggo"
},
{
    image:img5,
    para:"Big Eyed Buggy"
},
{
    image:img6,
    para:"The Innocent Look "
},
{
    image:img7,
    para:"The Saint Doggo"

},
{
    image:img4,
    para:"The Innocent Look"
}]
const Content = () => {
  return (
    <div className="grid grid-cols-4  gap-4 p-4 bg-gray-200 mx-auto" >
        {
            fig.map((value,index)=>(
                <div className="bg-white border border-2px border-gray-600 text-center  " key={index}>
                   <div className="m-3 "> <img  className="w-36 h-36 md:w-full md:object-cover"src={value.image} alt="dog"></img></div>
                    <p>{value.para}</p>

                </div>

            ))
        }

    </div>
  )
}

export default Content