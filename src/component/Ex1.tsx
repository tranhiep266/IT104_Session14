import {Component} from 'react';

interface State{
    userName:string
}

class Ex1 extends Component<object,State> {
    constructor(props:object){
        super(props);
        this.state={
            userName:"Tran Quang Hiep"
        }
    }
    componentDidMount() {
        setTimeout(()=>{
            this.setState({userName:"Hiep Tran"});
        },2000)
    }

    render() {
        return (
            <div>
                <h2>{this.state.userName}</h2>
            </div>
        );
    }
}

export default Ex1;