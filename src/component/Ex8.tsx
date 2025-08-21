import React, { Component, type FormEvent } from 'react';

interface State {
    email: string;
    password: string;
    errors: {
        email?: string;
        password?: string;
    };
    message: {
        text: string;
        type: 'success' | 'error' | '';
    };
}

class Ex8 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            email: '',
            password: '',
            errors: {},
            message: {
                text: '',
                type: '',
            },
        };
    }

    handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        this.setState({
            ...this.state,
            [name]: value,
            errors: {
                ...this.state.errors,
                [name]: ''
            },
            message: {
                text: '',
                type: '',
            },
        });
    };

    validate = (): boolean => {
        const { email, password } = this.state;
        const newErrors: State['errors'] = {};

        if (!email.trim()) {
            newErrors.email = 'Email không được để trống';
        }
        if (!password.trim()) {
            newErrors.password = 'Mật khẩu không được để trống';
        }

        this.setState({ errors: newErrors });
        return Object.keys(newErrors).length === 0;
    };

    handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (this.validate()) {
            const { email, password } = this.state;
            const existingUsersString = localStorage.getItem('registered_users');
            const users = existingUsersString ? JSON.parse(existingUsersString) : [];

            const foundUser = users.find(
                (user: { email: string; password: string }) =>
                    user.email === email && user.password === password
            );

            if (foundUser) {
                this.setState({
                    message: {
                        text: 'Đăng nhập thành công',
                        type: 'success',
                    },
                });
            } else {
                this.setState({
                    message: {
                        text: 'Đăng nhập thất bại',
                        type: 'error',
                    },
                });
            }
            setTimeout(() => {
                this.setState({
                    message: {
                        text: '',
                        type: '',
                    },
                });
            }, 3000);
        }
    };

    render() {
        const { email, password, errors, message } = this.state;
        const messageStyle = message.type === 'success' ? { color: 'green' } : { color: 'red' };

        return (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <form
                    onSubmit={this.handleSubmit}
                    style={{ padding: '40px', border: 'solid 2px grey', margin: '50px' }}
                >
                    <h2>Đăng nhập tài khoản</h2>

                    {message.text && (
                        <div style={{ ...messageStyle, marginBottom: '10px' }}>{message.text}</div>
                    )}

                    <p>Email</p>
                    <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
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
                    />
                    {errors.password && (
                        <p style={{ color: 'red', margin: '5px 0' }}>{errors.password}</p>
                    )}

                    <p></p>
                    <button
                        type="submit"
                        style={{ width: '100%', backgroundColor: 'lightblue', height: '30px', cursor: 'pointer' }}
                    >
                        Đăng nhập
                    </button>
                </form>
            </div>
        );
    }
}

export default Ex8;