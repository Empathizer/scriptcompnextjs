"use client"
import Script from "next/script"
export default function Page(){
    return(

        <div>
            <script src="location.js"
                onLoad={()=>{
                console.log("file loaded")
            }

            }
            />
            
            <h1>get user geolocation</h1>

        </div>

    )

}

//getting location in jaVASCRIPT with it we also create location.js file