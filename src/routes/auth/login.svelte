<script>
    import { navigate } from "sv-router/generated";
    import LoginForm from "../../components/auth/LoginForm.svelte";

</script>
<div class="h-svh w-full flex flex-col items-center justify-center gap-8 px-4">
    <div class="flex flex-col items-center">
        <small>NACOS DU LIBRARY PRINT SERVICE</small>
        <h1>Login</h1>
    </div>
    <LoginForm success={(v) => {
        navigate('/dashboard')
    }} />
</div>
