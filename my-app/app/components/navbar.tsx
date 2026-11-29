import Link from "next/link";
import { ThemeToggle } from "../components/themeToggle";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function NavigationBar() {
    return (
            <nav className="bg-ctp-peach-400 p-2">
                <ul className="flex flex-row gap-2 items-center justify-between">
                    <div>
                        <p>
                        Personal Journal of Phineus Nigellus |
                        </p>
                    </div>
                    <div className="lg:hidden">
                        <Sheet>
                            <SheetTrigger render={<Button variant="outline">
                                <Image
                                    src="/menu.svg"
                                    width={16}
                                    height={16}
                                    alt="Open Navigation menu"
                                ></Image>
                                </Button>} />
                            <SheetContent>
                                <SheetHeader>
                                <SheetTitle>Navigation Menu</SheetTitle>
                                <SheetDescription>
                                    Take a look around my blog.
                                </SheetDescription>
                                </SheetHeader>
                                <div className="flex items-center gap-2">
                                    <div className="flex flex-col">
                                        <Link href="/" className="hover:border-b-2 p-2 min-w-11 min-h-11">Home</Link>
                                        <Link href="/about" className="hover:border-b-2 p-2 min-w-11 min-h-11">About</Link>
                                        <Link href="/blog" className="hover:border-b-2 p-2 min-w-11 min-h-11">Blog</Link>
                                        <Link href="/contact" className="hover:border-b-2 p-2 min-w-11 min-h-11">Contact</Link>
                                        <Link href="/shop" className="hover:border-b-2 p-2 min-w-11 min-h-11">Shop</Link>
                                        <div className="ml-2 bg-amber-500"><ThemeToggle /></div>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                    <div className="flex items-center gap-2 max-lg:hidden">
                        <div className="flex flex-row">
                            <Link href="/" className="hover:border-b-2 p-2 min-w-11 min-h-11">Home</Link>
                            <Link href="/about" className="hover:border-b-2 p-2 min-w-11 min-h-11">About</Link>
                            <Link href="/blog" className="hover:border-b-2 p-2 min-w-11 min-h-11">Blog</Link>
                            <Link href="/contact" className="hover:border-b-2 p-2 min-w-11 min-h-11">Contact</Link>
                            <Link href="/shop" className="hover:border-b-2 p-2 min-w-11 min-h-11">Shop</Link>
                            <div className="ml-2 bg-amber-500"><ThemeToggle /></div>
                        </div>
                    </div>
                </ul>
            </nav>
    )
}