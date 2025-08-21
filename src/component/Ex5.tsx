import React, { Component, type FormEvent } from 'react';

interface State {
    productCode: string;
    productName: string;
    price: number;
    quantity: number;
}

class Ex5 extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            productCode: '',
            productName: '',
            price: 0,
            quantity: 0,
        };
    }

    handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        const parsedValue = name === 'price' || name === 'quantity' ? Number(value) : value;

        this.setState({
            ...this.state,
            [name]: parsedValue,
        });
    };

    handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log(this.state);
    };

    render() {
        return (
            <div style={{ display: 'flex', marginLeft: '35%' }}>
                <form
                    onSubmit={this.handleSubmit}
                    style={{ padding: '40px', border: 'solid 2px grey', margin: '50px' }}
                >
                    <h2>Thêm mới sản phẩm</h2>

                    <p>Mã sản phẩm</p>
                    <input
                        type="text"
                        name="productCode"
                        value={this.state.productCode}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                    />

                    <p>Tên sản phẩm</p>
                    <input
                        type="text"
                        name="productName"
                        value={this.state.productName}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                    />

                    <p>Giá</p>
                    <input
                        type="number"
                        name="price"
                        value={this.state.price}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                    />

                    <p>Số lượng</p>
                    <input
                        type="number"
                        name="quantity"
                        value={this.state.quantity}
                        onChange={this.handleChangeInput}
                        style={{ width: '100%', height: '30px' }}
                    />

                    <p></p>
                    <button
                        type="submit"
                        style={{ width: '100%', backgroundColor: 'lightblue', height: '30px' }}
                    >
                        Đăng ký
                    </button>
                </form>
            </div>
        );
    }
}

export default Ex5;
