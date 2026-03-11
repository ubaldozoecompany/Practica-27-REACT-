import React, {Component} from 'react' ;

class Song extends Component { 
    render (){
        return(
                <section className='cards-grid'>
                    <article className='cards'>
                        <h2>{this.props.tittle}</h2>
                        <p>{this.props.artist}</p>
                        <p>{this.props.duration}</p>
                    </article>
                </section>

        )
    }
}
export default Song;
