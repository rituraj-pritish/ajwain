import Link from "next/link";

import Logo from "./logo";
import FeatureImages from "./feature-images";
import { Button } from "@/components/ui/button";

export default function Home() {

  return (
    <section className='relative flex flex-col'>
      <header className='fixed top-0 left-0 right-0 w-full flex items-center justify-between p-4 max-w-5xl mx-auto backdrop-blur-sm z-50'>
        <span>
          <Logo />
        </span>
        <span className='flex items-center gap-4'>
          <Link href='/sign-in'>
            <Button variant='outline'>Sign In</Button>
          </Link>
          <Link href='/create-account'>
            <Button>Start Project</Button>
          </Link>
        </span>
      </header>

      <div className='grow flex flex-col items-center justify-center mx-auto my-40 px-4'>
        <h1 className='text-6xl font-medium leading-[80px] w-fit text-center'>
          One tool to{' '}
          <span className='underline underline-offset-8'>manage</span>
          <br /> project and your team
        </h1>
      </div>

      <div className='container p-4 max-w-5xl mx-auto'>
        <div className='border rounded'>
          <FeatureImages/>
        </div>
      </div>
    </section>
  );
}
