import { render } from '@testing-library/react'
import ModalProductGallery from './index'
import { galleries } from './data-static'

it('ModalProductGallery', () => {
    render(<ModalProductGallery galleries={galleries} />)
})
