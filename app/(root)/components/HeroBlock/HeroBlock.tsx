'use client'

import { TypeAnimation } from 'react-type-animation'

import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'



export const HeroBlock = () => {
    return (
        <section className='min-h-screen flex flex-col items-center justify-center'>
            <div className='container mx-auto px-4 py-20'>
                <h1 className='text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-center flex flex-col gap-2 items-center'>
                    Practice real interview
                    <span className='inline-block bg-indigo-500 text-white shadow-[0_0_20px_#6366f1] px-6 py-2 rounded-xl'>
                        <TypeAnimation
                            sequence={[
                                1000, // wait 1s before replacing "Mice" with "Hamsters"
                                'Frontend',
                                1000,
                                'Backend',
                                1000,
                                'Full Stack',
                                1000,
                                'AI',
                                1000,
                                'DevOps',
                                1000,
                                'Cybersecurity',
                                1000,
                                'Data Science',
                                1000,
                            ]}
                            wrapper="span"
                            speed={50}
                            className='text-5xl md:text-6xl font-extrabold tracking-tight text-center'
                            repeat={Infinity}
                        />
                    </span>
                </h1>
                <p className='text-indigo-100 text-lg md:text-xl font-light mb-12 max-w-xl mx-auto leading-relaxed text-center'> Get feedback from AI and improve your skills</p>

                <div className='flex justify-center items-center pb-5'>
                    <Button className='bg-purple-600 text-white rounded-lg px-20 py-6 text-lg font-semibold shadow-lgtransition-all duration-300 ease-in-out' asChild>
                        <Link href={'/dashboard'}>
                            <Sparkles className='group-hover:rotate-12 transition-transform duration-300' />
                            Start Practice Now
                        </Link>
                    </Button>
                </div>


                <div className='flex items-center gap-8 text-sm text-slate-200 justify-center'>
                    <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 bg-green-500 rounded-full' />
                        5+ interview types
                    </div>

                    <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 bg-primary rounded-full' />
                            No credit card required
                    </div>

                    <div className='flex items-center gap-2'>
                        <div className='w-2 h-2 bg-blue-500 rounded-full' />
                        Instant Feedback
                    </div>
                </div>

            </div>
        </section>
    )
}
