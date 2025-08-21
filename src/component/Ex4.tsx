import {Component} from 'react';

interface State{
    name:string;
}

class Ex4 extends Component<object,State> {
    constructor(props:object) {
        super(props);
        this.state={
            name:"Học code để đi làm"
        }
    }
    handleChange=()=>{
        this.setState({name:"Học code sẽ thành công. Cố lên!!!"})
    }
    render() {

        return (
            <div>
                <h2> Slogan: {this.state.name}</h2>
                <button onClick={this.handleChange}>Change state</button>
            </div>
        );
    }
}

export default Ex4;