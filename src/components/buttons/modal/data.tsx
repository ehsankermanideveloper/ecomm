import { ButtonModal } from './type'

export default {
    activeModal: 'modal-name',
    children: (
        <div className="rounded-xl bg-blue-700 px-10 py-2 text-white">
            Open modal
        </div>
    ),
    query: '?query=search',
} satisfies ButtonModal
