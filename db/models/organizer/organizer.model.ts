import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../..";
import User from "../auth/user.model";

interface OrganizerAttributes {
  id: string;
  name: string;
  ownerId: string;
  description?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface OrganizerCreationAttributes
  extends Optional<OrganizerAttributes, "id"> {}

class Organizer
  extends Model<OrganizerAttributes, OrganizerCreationAttributes>
  implements OrganizerAttributes
{
  public id!: string;
  public name!: string;
  public ownerId!: string;
  public description!: string;
  public isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Organizer.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    ownerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    description: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    modelName: "Organizer",
    tableName: "organizers",
    timestamps: true,
  }
);

// association

Organizer.belongsTo(User, { foreignKey: "id", as: "owner" });
User.hasOne(Organizer, { foreignKey: "ownerId", as: "organizers" });

export default Organizer;
