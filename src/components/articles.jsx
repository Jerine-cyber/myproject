import React from 'react'

const Article = () => {
    return (
        <article className='container mx-auto p-4'>
            <h2 className='text-2xl font-bold text-center py-4'>📰 Latest News</h2>
            <div className='flex shadow-lg max-w-4xl mx-auto p-4 bg-white rounded-lg'>
                <img 
                    className='w-1/3 rounded-lg'
                    src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..." 
                    alt="news image" 
                />
                <div className='mt-4 flex flex-col items-center ml-4'>
                    <h3 className='text-xl font-semibold'>🚀 Vite is Revolutionizing Frontend Development</h3>
                    <p className='text-gray-600 mt-2'>
                        Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects.
                    </p>
                </div>
            </div>
        </article>
    )
}

export default Article
