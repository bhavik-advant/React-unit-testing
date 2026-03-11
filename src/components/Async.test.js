import { render , screen } from "@testing-library/react"
import Async from "./Async"

describe('Async component', () => {
    test('renders posts if req succeeds',async () => {
        window.fetch = jest.fn();
        window.fetch.mockResolvedValueOnce({
            json : async () => [{id: 'p1', title : 'First post'}]
        });
        render(<Async />)

        const outputElement = await screen.findAllByRole('listitem');
        expect(outputElement).not.toHaveLength(0);
    })
})