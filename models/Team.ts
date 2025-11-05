import mongoose from 'mongoose'

const TeamMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    experience: {
      type: String,
      required: true,
      trim: true
    },
    specialties: [{
      type: String,
      trim: true
    }],
    image: {
      type: String,
      default: '/placeholder-avatar.jpg'
    },
    order: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
)

export default mongoose.models.TeamMember || mongoose.model('TeamMember', TeamMemberSchema)
