import { Component,type FormEvent,type ChangeEvent } from 'react';

interface State {
    gender: string;
}

class GenderForm extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            gender: '',
        };
    }

    handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        this.setState({ gender: event.target.value });
    };

    handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log('Giới tính:', this.state.gender);
    };

    render() {
        return (
            <form
                onSubmit={this.handleSubmit}
                style={{
                    border: '1px solid #ccc',
                    padding: '20px',
                    width: '200px',
                    margin: '30px auto',
                }}
            >
                <p>Giới tính: {this.state.gender}</p>

                <div>
                    <input
                        type="radio"
                        id="nam"
                        name="gender"
                        value="Nam"
                        checked={this.state.gender === 'Nam'}
                        onChange={this.handleChange}
                    />
                    <label htmlFor="nam">Nam</label>
                </div>

                <div>
                    <input
                        type="radio"
                        id="nu"
                        name="gender"
                        value="Nữ"
                        checked={this.state.gender === 'Nữ'}
                        onChange={this.handleChange}
                    />
                    <label htmlFor="nu">Nữ</label>
                </div>

                <div>
                    <input
                        type="radio"
                        id="khac"
                        name="gender"
                        value="Khác"
                        checked={this.state.gender === 'Khác'}
                        onChange={this.handleChange}
                    />
                    <label htmlFor="khac">Khác</label>
                </div>

                <button type="submit" style={{ marginTop: '10px' }}>
                    Submit
                </button>
            </form>
        );
    }
}

export default GenderForm;
