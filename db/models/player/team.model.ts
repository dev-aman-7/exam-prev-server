import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../";
import Player from "./player.model";

interface TeamAttributes {
  id: string;
  teamName: string;
  playersId: string[]; // Array of player UUIDs
  ageCategory: "U-19" | "All age" | "35+";
  captain: string; // player_id (FK)
  createdAt?: Date;
  updatedAt?: Date;
}

interface TeamCreationAttributes extends Optional<TeamAttributes, "id"> {}

class Team
  extends Model<TeamAttributes, TeamCreationAttributes>
  implements TeamAttributes
{
  public id!: string;
  public teamName!: string;
  public playersId!: string[];
  public ageCategory!: "U-19" | "All age" | "35+";
  public captain!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Team.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    teamName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    playersId: {
      type: DataTypes.JSONB, // Storing array of player IDs
      allowNull: false,
    },
    ageCategory: {
      type: DataTypes.ENUM("U-19", "All age", "35+"),
      allowNull: false,
    },
    captain: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Player,
        key: "id",
      },
    },
  },
  {
    sequelize,
    tableName: "teams",
    timestamps: true,
  }
);

Team.belongsTo(Player, { foreignKey: "captain", as: "captainPlayer" });

export { Team };
export default Team;
