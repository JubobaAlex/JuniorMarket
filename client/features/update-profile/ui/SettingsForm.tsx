'use client'
import { useState } from "react"
import { FORM_CONFIG, SettingsRole } from "../model/config"
import '../style/SettingsForm.css'
import handleDelete from "@/features/auth/model/handleDelete"
import { useRouter } from "next/navigation"
import hadleUpdateProfile from "../model/hadleUpdateProfile"
import Modal from "@/shared/Modal/ui/Modal"
import { useSelector } from "react-redux"
import { RootState } from "@/app/store"

interface Props {
    role:SettingsRole
}

export default function SettingsForm({role}:Props) {
    const router = useRouter()
    const [formData, setFormData] = useState<Record<string, string>>({});
    const config = FORM_CONFIG[role]
    const [error , setError] = useState<null | Error>(null)
    const [isOpenModal , setIsOpenModal] = useState<boolean>(false)
    const [isDisabled , setIsDisabled] = useState<boolean>(false)
     const user = useSelector(
        (state: RootState) => state.auth.user
    );

    function handleChange(key:string , value:string) {
        setFormData((prev) => ({...prev , [key]:value}))
    }
    
    async function hadleSumbit() {
        try {
             for (const field of config.fields) {
            if (!formData[field.name]?.trim()) {
                throw new Error(`Заполните поле "${field.label}"`);
            }
            }

            if (role === 'password') {
            if (formData.password !== formData.confirmPassword) {
                throw new Error('Пароли не совпадают');
            }
            if (formData.password.length < 8) {
                throw new Error('Пароль должен быть минимум 8 символов');
            }
            }

            if (role === 'email') {
            const email = formData.email?.trim();
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                throw new Error('Некорректный email');
            }
            }

            if (role === 'name') {
            if (formData.name.trim().length < 2) {
                throw new Error('Имя слишком короткое');
            }
        }
        
        setIsDisabled(true);
        const { confirmPassword, ...payload } = formData
            if(config.danger) {
                if(user?.password === formData.password.trim()) {
                    await handleDelete()
                    router.push('/')
                }
        } else {
                await hadleUpdateProfile(payload)
                router.push('/')
        }
        } catch(err) {
            if (err instanceof Error) {
                setError(err)
                setIsOpenModal(true)
            }
        }finally {
            setIsDisabled(false)
        }
    }


    function handleRetry() {
        setIsOpenModal(false)
        setError(null)
        hadleSumbit()
    }

    return (
        <div className="container-settings-form">
            <h2 className="card-title-settings-form">{config.title}</h2>
            {config.description && <p className="card-sub-settings-form">{config.description}</p>}
            <div className="form-settings-form">
                {config.fields.map((field) => (
                    <div className="field-settings-form" key={field.name}>
                        <label htmlFor={field.name}>{field.label}</label>
                        <input 
                            id={field.name}
                            name={field.name}
                            value={formData[field.name] || ''}
                            type={field.type}
                            placeholder={field.placeholder} 
                            onChange={(e) => handleChange(field.name , e.target.value)}
                        />
                    </div>
                ))}
                 <div className="actions-settings-form">
                    <button
                        disabled={isDisabled}
                        type="submit"
                        className={config.danger ? 'btn btn-danger' : 'btn btn-primary'}
                        onClick={hadleSumbit}
                    >
                        {config.submitText}
                    </button>
                 </div>
            </div>

            {error && isOpenModal && (
                <Modal 
                    title="Ошибка"
                    description={error.message}
                    cancelText="Ok"
                    confirmText="Попробовать ещё раз"
                    onClose={() => {
                        setIsOpenModal(false)
                    }}
                    onConfirm={handleRetry}
                />
            )}
        </div>
    )
}