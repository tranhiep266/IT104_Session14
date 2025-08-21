import React, { Component, createRef, type FormEvent } from 'react';

interface State {
    fullName: string;
    email: string;
    password: string;
    phone: string;
    errors: {
        fullName?: string;
        email?: string;
        password?: string;
    };
    successMessage: string;
}

class Ex7 extends Component<object, State> {
    private fullNameInputRef = createRef<HTMLInputElement>();
    private emailInputRef = createRef<HTMLInputElement>();
    private passwordInputRef = createRef<HTMLInputElement>();

    constructor(props: object) {
        super(props);
        this.state = {
            fullName: '',
            email: '',
            password: '',
            phone: '',
            errors: {},
            successMessage: '',
        };
    }

    componentDidMount() {
        this.fullNameInputRef.current?.focus();
    }

    handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        this.setState({
            ...this.state,
            [name]: value,
            errors: {
                ...this.state.errors,
                [name]: ''
            }
        });
    };

    isEmailDuplicated = (email: string): boolean => {
        try {
            const existingData = localStorage.getItem('registered_users');
            if (existingData) {
                const users: { email: string }[] = JSON.parse(existingData);
                return users.some(user => user.email === email);
            }
        } catch (e) {
            console.error("Failed to access localStorage", e);
        }
        return false;
    };

    validate = (): boolean => {
        const { fullName, email, password } = this.state;
        const newErrors: State['errors'] = {};

        if (!fullName.trim()) {
            newErrors.fullName = 'Họ và tên không được để trống';
            this.fullNameInputRef.current?.focus(); // Focus the field with the first error
        } else if (!email.trim()) {
            newErrors.email = 'Email không được để trống';
            this.emailInputRef.current?.focus();
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email không hợp lệ';
            this.emailInputRef.current?.focus();
        } else if (this.isEmailDuplicated(email)) {
            newErrors.email = 'Email đã được sử dụng';
            this.emailInputRef.current?.focus();
        } else if (!password.trim()) {
            newErrors.password = 'Mật khẩu không được để trống';
            this.passwordInputRef.current?.focus();
        }

        this.setState({ errors: newErrors });
        return Object.keys(newErrors).length === 0;
    };

    handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (this.validate()) {
            const { fullName, email, password, phone } = this.state;
            const userData = { fullName, email, password, phone };
            const existingUsers = localStorage.getItem('registered_users');
            const users = existingUsers ? JSON.parse(existingUsers) : [];
            users.push(userData);
            localStorage.setItem('registered_users', JSON.stringify(users));
            this.setState({
                fullName: '',
                email: '',
                password: '',
                phone: '',
                errors: {},
                successMessage: 'Đăng ký tài khoản thành công!',
            });
            setTimeout(() => {
                this.setState({ successMessage: '' });
                this.fullNameInputRef.current?.focus();
            }, 3000);
        }
    };

    render() {
        const { fullName, email, password, phone, errors, successMessage } = this.state;
        return (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <form
                    onSubmit={this.handleSubmit}
                    style={{ padding: '40px', border: 'solid 2px grey', margin: '50px' }}
                >
                    <h2>Đăng kí tài khoản</h2>
                    {successMessage && (
                        <div style={{ color: 'green', marginBottom: '10px' }}>{successMessage}</div>
                    )}
                    <p>Họ và tên</p>
                    <input
                        type="text"
                        name="fullName"
                        value={fullName}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                        ref={this.fullNameInputRef} // Attach the ref here
                    />
                    {errors.fullName && (
                        <p style={{ color: 'red', margin: '5px 0' }}>{errors.fullName}</p>
                    )}
                    <p>Email</p>
                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                        ref={this.emailInputRef} // Attach the ref here
                    />
                    {errors.email && (
                        <p style={{ color: 'red', margin: '5px 0' }}>{errors.email}</p>
                    )}
                    <p>Mật khẩu</p>
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                        ref={this.passwordInputRef} // Attach the ref here
                    />
                    {errors.password && (
                        <p style={{ color: 'red', margin: '5px 0' }}>{errors.password}</p>
                    )}
                    <p>Số điện thoại</p>
                    <input
                        type="tel"
                        name="phone"
                        value={phone}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                    />
                    <p></p>
                    <button
                        type="submit"
                        style={{ width: '100%', backgroundColor: 'lightblue', height: '30px', cursor: 'pointer' }}
                    >
                        Đăng ký
                    </button>
                </form>
            </div>
        );
    }
}

export default Ex7;