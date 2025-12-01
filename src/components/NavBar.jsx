import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { faChevronUp, faCircleInfo, faSearch } from '@fortawesome/free-solid-svg-icons'
import { faAndroid, faApple } from '@fortawesome/free-brands-svg-icons'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

export default function NavBar() {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    useGSAP(() => {
        if(isDropdownOpen) {
            gsap.to('.arrow', {duration: .1, rotation: 0})
        }else {
            gsap.to('.arrow', {duration: .1, rotation: 180})
        }
    }, [isDropdownOpen])

  return (
    <nav className='grid grid-cols-3 items-center'>
        <div className='flex gap-10'>
            <a href="#">FAQ</a>
            <a href="#">Wall of <FontAwesomeIcon className='text-s' icon={faHeart}/> </a>
            <div className="dropdown-container relative">
                <div className='absolute'>
                    <a onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                    className="flex items-center gap-1.5">Resources <FontAwesomeIcon className='text-xs arrow' icon={faChevronUp}/></a>
                    {isDropdownOpen && 
                    <ul className='w-100'>
                        <li>
                            <a href="#"><FontAwesomeIcon icon={faCircleInfo}/> Help Center</a>
                        </li>
                        <li>
                            <a href="#"><FontAwesomeIcon icon={faApple}/> iOS</a>
                        </li>
                        <li>
                            <a href="#"><FontAwesomeIcon icon={faAndroid} /> Android</a>
                        </li>
                    </ul>
                    }
                </div>
            </div>
        </div>

        <div className="logo max-w-[175px] justify-self-center">
            <img src="/images/logo.png" className='md:block hidden' alt="logo" />
            <img src="/images/mob-logo.png" className='md:hidden block' alt="logo" />
        </div>

        <div className='flex items-center gap-5 justify-self-end'>
            <div className="search-bar">
                <FontAwesomeIcon icon={faSearch} />
                <input type="text" placeholder='Search creators' />
            </div>
            <a href="" className="login btn ">Log in</a>
            <a href="" className="register bg-yellow-primary btn ">Sign up</a>
        </div>
    </nav>
  )
}
