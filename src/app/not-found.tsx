

import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

function NotFound() {
  return (
    <div className='flex flex-col items-center justify-center text-center 
                    min-h-[70vh] px-4'>
        <h2 className='text-6xl font-semibold mb-4'>404</h2>  
        <h2 className='text-2xl font-semibold mb-6'>Page not found</h2> 
        <p className='text-muted-foreground max-w-md mb-8'>
            the page you are requesting doesn't exist
        </p>     

        <Button asChild>
            <Link href={'/'}>Go to Home</Link>
        </Button>        
    </div>

  )
}

export default NotFound