import React, {Component} from 'react' ;

class Header extends Component { 
    componentDidMount() {
        console.log("PAGINA CARGADA CORRECTAMENTE");
    }
    render (){
        return(
            <header>
                <h1>{this.props.appName}</h1>
            </header>
        )
    }
}

export default Header;
