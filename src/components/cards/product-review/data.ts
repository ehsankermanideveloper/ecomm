import { CardProductReview } from './type'

export default {
    id: 'f7f08be5-512e-484f-95ab-a22d212a42c4',
    title: 'I think this is good',
    content: 'I think this is good for normal usage',
    rating: '3',
    positivePoints: ['Is a good phone'],
    negativePoints: ['Is a bad phone'],
    tags: ['#Test', '#TESTPRODUCT', '#GOODCONTENT'],
    isVerifiedPurchase: true,
    user: {
        firstName: 'Ehsan',
        lastName: 'Kermani',
    },
    galleries: [],
} satisfies CardProductReview
