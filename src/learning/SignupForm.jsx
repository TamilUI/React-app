import { useForm } from 'react-hook-form';

export default function SignupForm() {
  // 1. useForm-லிருந்து தேவையானவற்றை எடுக்கிறோம்
  const { register, handleSubmit, formState: { errors } } = useForm();

  // 2. எல்லாம் சரியாக இருந்தால் இந்த ஃபங்ஷன் இயங்கும்
  const onSubmit = (data) => {
    console.log("பயனர் கொடுத்த தகவல்:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      
      {/* Input 1: பெயர் */}
      <input  {...register("username", { required: "பெயர் கட்டாயம் தேவை" })} 
      />
      {errors.username && <p>{errors.username.message}</p>}

      {/* Input 2: பாஸ்வேர்ட் */}
      <input 
        type="password" placeholder="பாஸ்வேர்ட்" {...register("password", { required: "பாஸ்வேர்ட் தேவை", minLength: { value: 6, message: "குறைந்தது 6 எழுத்துகள் வேண்டும்" }
        })} 
      />
      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit">Submit</button>
    </form>
  );
}
