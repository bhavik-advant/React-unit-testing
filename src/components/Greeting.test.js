import { render , screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event';
import Greeting from './Greeting'

describe('Greeting component', ()=> {
    test('renders hello world as a text', ()=>{
        //Arrange
        render(<Greeting />);
    
        // Act
        // ..nothing
    
        // Assert
        const helloWorld = screen.getByText('Hello World!');
        expect(helloWorld).toBeInTheDocument();
    
    });
    test('renders "good to see you" if the button was NOT clicked', ()=>{
        render(<Greeting />);

        const textNotChanged = screen.getByText(`It's good to see you!`)
        expect(textNotChanged).toBeInTheDocument();
    });
    test('render "Changed! "if the button was clicked', ()=>{
        //Arrange
        render(<Greeting />);

        // Act
        const buttonElement = screen.getByRole('button');
        userEvent.click(buttonElement)

        // Assert
        const textNotChanged = screen.getByText(`Changed!`)
        expect(textNotChanged).toBeInTheDocument();
    });

    test('does not render good to see you if the button way clicked', ()=>{
        //Arrange
        render(<Greeting />);

        // Act
        const buttonElement = screen.getByRole('button');
        userEvent.click(buttonElement)

        // Assert
        const textNotChanged = screen.queryByText('good to see you' , {exact : false});
        expect(textNotChanged).toBeNull();
    });
})