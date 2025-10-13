"use client"

import { registerUser } from "@/actions/register"
import { Form } from "@heroui/form"
import { Input } from "@heroui/input"
import { Button } from "@heroui/react"
import { useState } from "react"

interface IProps {
    onClose: () => void
}

const RegistrationForm = ( { onClose }: IProps ) => {

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: ""
    })

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Форма отправлена : ", formData)

        registerUser(formData)

        onClose()
    }

    return (
        <Form className="w-full max-w-xs" onSubmit={handleSubmit}>
            <Input
                isRequired
                errorMessage="Please enter a valid email"
                label="Email"
                name="email"
                placeholder="Введите email"
                type="email"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                validate={value => {
                    if (!value) return "Почта обязательна!"
                    if (!validateEmail(value)) return "Введите корректную почту!"
                    return null
                }}
            />
            <Input 
                isRequired
                name="password"
                placeholder="Введите пароль"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                validate={value => {
                    if (!value) return "Пароль обязателен!"
                    if (value.length < 8) return "Пароль должен содержать не менее 8 символов"
                }}
            />
            <Input 
                isRequired
                name="confirmPassword"
                placeholder="Введите повторно пароль"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                validate={value => {
                    if (!value) return "Пароль для подверждения обязателен!"
                    if (value !== formData.password) return "Пароль должен совпадать с предыдущим"
                    return null
                }}
            />
            <div className="flex w-[100%] gap-4 items-center pt-8 justify-center">
                <Button onPress={onClose}>
                    Отмена
                </Button>
                <Button color="primary" type="submit">
                    Зарегистрировать
                </Button>
            </div>
        </Form>
    )
}

export default RegistrationForm