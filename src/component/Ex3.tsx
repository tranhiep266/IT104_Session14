import {Component} from 'react';

interface State{
    name:string;
}

class Ex3 extends Component<object,State> {
    constructor(props:object) {
        super(props);
        this.state={
            name:"Rikkei Academy"
        }
    }
    handleChange=()=>{
        this.setState({name:"RikkeiSoft"})
    }
    render() {

        return (
            <div>
                <h2> Company: {this.state.name}</h2>
                <button onClick={this.handleChange}>Change state</button>
            </div>
        );
    }
}

export default Ex3;