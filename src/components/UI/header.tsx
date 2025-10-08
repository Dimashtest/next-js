"use client"

import { siteConfig } from "@/config/site.config";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Button, navbar } from "@heroui/react";
import Image from "next/image";
import Link from "next/link"
import { usePathname } from "next/navigation";
import RegistrationModal from "./modals/registration.modal";
import LoginModal from "./modals/login.modal";
import { useState } from "react";

export const Logo = () => {
    return (
        <Image
            src="/logo.png"
            alt="Numb"
            width={50}
            height={50}
            priority
        />
    );
};

export default function Login() {

    const pathName = usePathname()

    const [isRegistrationOpen, setIsRegistrationOpen] = useState(false)
    const [isLoginOpen, setIsLoginOpen] = useState(false)

    return (
        <Navbar className="h-[10vh]">
            <NavbarBrand>
                <Logo />
                <p className="font-bold text-inherit">{ siteConfig.title }</p>
            </NavbarBrand>
            <NavbarContent className="hidden sm:flex gap-4" justify="center">
                {
                    siteConfig.navigation.map(item => {
                        const isActive = item.href === pathName
                        return (
                            <NavbarItem isActive key={item.name}>
                                <Link aria-current="page" href={item.href}
                                    className={`px-3 py-1 ${isActive ? "text-blue-300" : "text-black"}`}>
                                    {item.name}
                                </Link>
                            </NavbarItem>
                        )
                    })}

            </NavbarContent>
            <NavbarContent justify="end">
                <NavbarItem className="hidden lg:flex">
                    <Button 
                    as={Link}
                    color="secondary"
                    href="#"
                    variant="flat"
                    onPress={() => setIsLoginOpen(true)}                    
                    >
                        Авторизация
                    </Button>
                </NavbarItem>
                <NavbarItem>
                    <Button 
                    as={Link}
                    color="primary"
                    href="#"
                    variant="flat"
                    onPress={() => setIsRegistrationOpen(true)} 
                    >
                        Регистрациия
                    </Button>
                </NavbarItem>
            </NavbarContent>
            <RegistrationModal
            isOpen={isRegistrationOpen} 
            onClose={() => setIsRegistrationOpen(false)}
            />
            <LoginModal 
            isOpen={isLoginOpen} 
            onClose={() => setIsLoginOpen(false)}
            />
        </Navbar>
    );
}
