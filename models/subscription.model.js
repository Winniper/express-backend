import mongoose from 'mongoose'

const subscriptionSchema = new mongoose.Schema({
    name : {
        type: String,
        required: [true, "Subscription name is required"],
        trim: true,
        minLength: 2,
        maxLength: 50, 
    },
    price : {
        type: Number,
        required: [true, "Price is required"],
        min: [1 , "Price should be greater than 0"]
    },
    currency: {
        type: String,
        enum: ['USD', 'ERU', 'RUP'],
        default: 'RUP',
    },
    frequency: {
        type: String,
        enum: ['Daily', 'Weekly', 'Monthly', 'Yearly'],
    },
    category:{
        type: String, 
        enum: ['Sports', 'Entertainment', 'Education', 'Others'],
        required : [true, 'Category is required']
    },
    paymentMethod: {
        type: String,
        required: [true, "It's required"],
        trim: true
    },
    status: {
        type: String,
        enum: ["Active", "Canceled", "Expired"],
        default: "Active",
    },
    startDate : {
        type: Date,
        required: true,
        validate : {
            validator : (value) => value <= new Date(),
            message: "The start date must be in the past"
        }
    },
    renewalDate: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) { return value >= this.startDate},
            message: "Renewal date should be after start date"
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
}, {timestamps: true})

subscriptionSchema.pre('save', function(next){
    if(!this.renewalDate){
        const renewalPeriod = {
            'Daily' : 1,
            'Weekly': 7,
            'Monthly': 30,
            'Yearly': 365,
        }

        this.renewalDate = new Date(this.startDate)
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriod[this.frequency])
    }

    if(this.renewalDate < new Date()){
        this.status = "Expired"
    }
    next()
})

const Subscription = mongoose.model('Subscriptions', subscriptionSchema)

export default Subscription